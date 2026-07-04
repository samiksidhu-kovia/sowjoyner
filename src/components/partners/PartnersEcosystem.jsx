import React, { useState } from "react";
import { Home, Briefcase, GraduationCap, Truck, Leaf, BookOpen, Building2, Users, TreePine } from "lucide-react";

const nodes = [
  { icon: Home, label: "Housing Providers", pos: { x: 14, y: 12 } },
  { icon: Briefcase, label: "Employers", pos: { x: 50, y: 6 } },
  { icon: GraduationCap, label: "Educators", pos: { x: 86, y: 12 } },
  { icon: Truck, label: "Transportation", pos: { x: 88, y: 50 } },
  { icon: Leaf, label: "Wellness & Food Support", pos: { x: 86, y: 88 } },
  { icon: BookOpen, label: "Ministries & Nonprofits", pos: { x: 50, y: 94 } },
  { icon: Building2, label: "Business Services", pos: { x: 14, y: 88 } },
  { icon: Users, label: "Community Outreach", pos: { x: 12, y: 50 } },
];

export default function PartnersEcosystem() {
  const [active, setActive] = useState(null);

  return (
    <section className="bg-white px-4 py-14 md:py-20">
      <div className="sba-container">
        <div className="max-w-2xl mb-8 md:mb-10">
          <p className="sba-label">Ecosystem</p>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-2">Where Partners Fit in the SBA Ecosystem</h2>
          <div className="sba-gold-line mb-4" />
          <p className="text-base text-sba-charcoal/70 font-body leading-relaxed">
            SBA partners help connect practical support across housing, employment, education, wellness, business services, transportation, ministry outreach, and community care.
          </p>
        </div>

        {/* Desktop radial map */}
        <div className="hidden md:block relative w-full h-[460px]">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {nodes.map((n, i) => (
              <line
                key={n.label}
                x1="50"
                y1="50"
                x2={n.pos.x}
                y2={n.pos.y}
                stroke={active === i ? "#D4AF37" : "#A7B98D"}
                strokeWidth={active === i ? 2 : 1.25}
                vectorEffect="non-scaling-stroke"
                className="transition-all duration-300"
              />
            ))}
          </svg>

          {/* Center node */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[190px] rounded-2xl bg-sba-forest text-white px-5 py-4 text-center shadow-[0_8px_28px_rgba(30,77,52,0.25)] z-10">
            <div className="flex items-center justify-center gap-1.5 mb-1.5">
              <TreePine size={15} className="text-sba-gold" strokeWidth={1.5} />
              <span className="text-[10px] font-body font-semibold uppercase tracking-widest text-sba-gold">Center</span>
            </div>
            <h3 className="font-heading text-[15px] font-bold leading-tight">SowJoyner Branch Alliance</h3>
          </div>

          {/* Surrounding nodes */}
          {nodes.map((n, i) => (
            <div
              key={n.label}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              style={{ left: `${n.pos.x}%`, top: `${n.pos.y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 w-[176px] rounded-xl bg-white border px-3.5 py-3 transition-all duration-300 z-20 ${
                active === i
                  ? "-translate-y-[calc(50%_-_3px)] border-sba-gold shadow-[0_10px_28px_rgba(0,0,0,0.10)]"
                  : "border-sba-cream shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${active === i ? "bg-sba-gold/15" : "bg-sba-cream"}`}>
                  <n.icon size={16} className={`transition-colors ${active === i ? "text-sba-gold" : "text-sba-forest"}`} strokeWidth={1.5} />
                </div>
                <h4 className="font-heading text-[12.5px] font-bold text-sba-navy leading-tight">{n.label}</h4>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile vertical spine */}
        <div className="md:hidden relative pl-12">
          <div className="absolute left-5 top-2 bottom-2 w-px bg-sba-gold/40" aria-hidden="true" />

          <div className="relative mb-4">
            <div className="absolute left-[-30px] top-1/2 -translate-y-1/2 w-6 h-px bg-sba-gold/40" aria-hidden="true" />
            <div className="rounded-2xl bg-sba-forest text-white px-5 py-4 text-center shadow-[0_8px_24px_rgba(30,77,52,0.2)]">
              <div className="flex items-center justify-center gap-1.5 mb-1.5">
                <TreePine size={15} className="text-sba-gold" strokeWidth={1.5} />
                <span className="text-[10px] font-body font-semibold uppercase tracking-widest text-sba-gold">Center</span>
              </div>
              <h3 className="font-heading text-[15px] font-bold leading-tight">SowJoyner Branch Alliance</h3>
            </div>
          </div>

          {nodes.map((n, i) => (
            <div
              key={n.label}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              className="relative mb-3"
            >
              <div
                className={`absolute left-[-30px] top-1/2 -translate-y-1/2 w-6 h-px transition-colors ${active === i ? "bg-sba-gold" : "bg-sba-gold/40"}`}
                aria-hidden="true"
              />
              <div className={`rounded-xl bg-white border px-4 py-3.5 transition-all duration-300 ${active === i ? "border-sba-gold shadow-[0_6px_18px_rgba(0,0,0,0.08)]" : "border-sba-cream"}`}>
                <div className="flex items-center gap-2.5">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${active === i ? "bg-sba-gold/15" : "bg-sba-cream"}`}>
                    <n.icon size={16} className={`transition-colors ${active === i ? "text-sba-gold" : "text-sba-forest"}`} strokeWidth={1.5} />
                  </div>
                  <h4 className="font-heading text-[13px] font-bold text-sba-navy leading-tight">{n.label}</h4>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}