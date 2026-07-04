import React from "react";
import { TreePine, CreditCard, Shield, Leaf, Truck, Plane, BookOpen } from "lucide-react";

const branches = [
  { icon: CreditCard, name: "FlowPoint Systems", url: "https://flowpointsys.com/", pos: { x: 12, y: 18 } },
  { icon: Shield, name: "TrueCover Assurance", url: "https://truecover.co/", pos: { x: 12, y: 82 } },
  { icon: Leaf, name: "Mind Your Greens", url: "https://mindyourgreens.com/", pos: { x: 88, y: 18 } },
  { icon: Truck, name: "YuNI Advance", url: "https://yuniadvance.com/", pos: { x: 50, y: 14 } },
  { icon: Plane, name: "YuNI Thai", url: "https://yunithai.com/", pos: { x: 88, y: 82 } },
  { icon: BookOpen, name: "Yasharahla Ministries", url: "https://yminc.org/", pos: { x: 50, y: 86 } },
];

export default function AboutEcosystem() {
  return (
    <section id="ecosystem" className="bg-sba-cream px-4 py-14 md:py-20">
      <div className="sba-container">
        <div className="max-w-2xl mb-8 md:mb-10">
          <p className="sba-label">Our Ecosystem</p>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-3 leading-tight">
            Part of the Yasharahla Ministries Ecosystem
          </h2>
          <div className="sba-gold-line mb-5" />
          <p className="text-base text-sba-charcoal/70 font-body leading-relaxed">
            SBA is part of the Yasharahla Ministries ecosystem and works alongside affiliated organizations to connect people with practical resources, business relationships, housing pathways, workforce opportunities, and community support. Together, each branch strengthens individuals, families, businesses, and communities.
          </p>
        </div>

        {/* Compact branch visual */}
        {/* Desktop radial */}
        <div className="hidden md:block relative w-full h-[340px]">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {branches.map((b) => (
              <line
                key={b.name}
                x1="50"
                y1="50"
                x2={b.pos.x}
                y2={b.pos.y}
                stroke="#A7B98D"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          {/* Center */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[150px] rounded-xl bg-sba-forest text-white px-3 py-3 text-center shadow-[0_6px_18px_rgba(30,77,52,0.2)] z-10">
            <TreePine size={14} className="text-sba-gold mx-auto mb-1" strokeWidth={1.5} />
            <h3 className="font-heading text-[12px] font-bold leading-tight">SowJoyner Branch Alliance</h3>
          </div>
          {branches.map((b) => (
            <a
              key={b.name}
              href={b.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ left: `${b.pos.x}%`, top: `${b.pos.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-[150px] rounded-lg bg-white border border-sba-cream px-3 py-2.5 flex items-center gap-2 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:border-sba-gold hover:shadow-[0_6px_18px_rgba(0,0,0,0.08)] transition-all duration-200 z-20"
            >
              <div className="w-7 h-7 rounded-md bg-sba-cream flex items-center justify-center flex-shrink-0">
                <b.icon size={13} className="text-sba-forest" strokeWidth={1.5} />
              </div>
              <span className="font-body text-[11px] font-semibold text-sba-navy leading-tight">{b.name}</span>
            </a>
          ))}
        </div>

        {/* Mobile vertical stack */}
        <div className="md:hidden">
          <div className="rounded-xl bg-sba-forest text-white px-4 py-3 text-center mb-3">
            <TreePine size={14} className="text-sba-gold mx-auto mb-1" strokeWidth={1.5} />
            <h3 className="font-heading text-[13px] font-bold leading-tight">SowJoyner Branch Alliance</h3>
          </div>
          <div className="space-y-2.5">
            {branches.map((b) => (
              <a key={b.name} href={b.url} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-white border border-sba-cream px-3.5 py-2.5 flex items-center gap-2.5 hover:border-sba-gold transition-colors duration-200">
                <div className="w-7 h-7 rounded-md bg-sba-cream flex items-center justify-center flex-shrink-0">
                  <b.icon size={13} className="text-sba-forest" strokeWidth={1.5} />
                </div>
                <span className="font-body text-[13px] font-semibold text-sba-navy">{b.name}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}