import React, { useState } from "react";
import { CreditCard, Shield, Leaf, Truck, Plane, BookOpen, TreePine } from "lucide-react";

const branches = [
  { icon: CreditCard, name: "FlowPoint Systems", desc: "Payment solutions", url: "https://flowpointsys.com/", pos: { x: 15, y: 16 } },
  { icon: Shield, name: "TrueCover Assurance", desc: "Insurance protection", url: "https://truecover.co/", pos: { x: 15, y: 50 } },
  { icon: Leaf, name: "Mind Your Greens", desc: "Food and wellness", url: "https://mindyourgreens.com/", pos: { x: 15, y: 84 } },
  { icon: Truck, name: "YuNI Advance", desc: "Transportation and logistics", url: "https://yuniadvance.com/", pos: { x: 85, y: 16 } },
  { icon: Plane, name: "YuNI Thai", desc: "Travel and cultural exchange", url: "https://yunithai.com/", pos: { x: 85, y: 50 } },
  { icon: BookOpen, name: "Yasharahla Ministries", desc: "Ministry and outreach", url: "https://yminc.org/", pos: { x: 85, y: 84 } },
];

export default function Ecosystem() {
  const [active, setActive] = useState(null);

  return (
    <section className="bg-white">
      <div className="sba-container pt-12 md:pt-16 pb-16 md:pb-20 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left text */}
          <div className="lg:col-span-5">
            <p className="sba-label">Our Ecosystem</p>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-4 leading-tight">
              One Tree. Many Branches. One Purpose.
            </h2>
            <p className="text-[15px] text-sba-charcoal/70 font-body leading-relaxed mb-5">
              SBA stands as its own organization while working within the broader Yasharahla Ministries ecosystem. Each branch serves a distinct purpose while working together to strengthen individuals, families, businesses, and communities.
            </p>
            <div className="flex items-center gap-2 text-sba-gold">
              <TreePine size={16} strokeWidth={1.5} />
              <span className="font-heading text-sm italic text-sba-forest">One Tree. Many Branches. One Purpose.</span>
            </div>
          </div>

          {/* Right — visual branch map */}
          <div className="lg:col-span-7">
            {/* Desktop radial map */}
            <div className="hidden lg:block relative w-full h-[440px] xl:h-[470px]">
              {/* Connecting lines */}
              <svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                {branches.map((b, i) => (
                  <line
                    key={b.name}
                    x1="50"
                    y1="50"
                    x2={b.pos.x}
                    y2={b.pos.y}
                    stroke={active === i ? "#D4AF37" : "#A7B98D"}
                    strokeWidth={active === i ? 2 : 1.25}
                    vectorEffect="non-scaling-stroke"
                    className="transition-all duration-300"
                  />
                ))}
              </svg>

              {/* Center node */}
              <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[180px] rounded-2xl bg-sba-forest text-white px-5 py-4 text-center shadow-[0_8px_28px_rgba(30,77,52,0.25)] z-10"
              >
                <div className="flex items-center justify-center gap-1.5 mb-1.5">
                  <TreePine size={15} className="text-sba-gold" strokeWidth={1.5} />
                  <span className="text-[10px] font-body font-semibold uppercase tracking-widest text-sba-gold">Center</span>
                </div>
                <h3 className="font-heading text-[15px] font-bold leading-tight mb-1">SowJoyner Branch Alliance</h3>
                <p className="text-[10.5px] font-body text-white/70 tracking-wide">Housing • Opportunity • Community</p>
              </div>

              {/* Branch nodes */}
              {branches.map((b, i) => (
                <a
                  key={b.name}
                  href={b.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  style={{ left: `${b.pos.x}%`, top: `${b.pos.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-[196px] rounded-xl bg-white border px-4 py-3.5 transition-all duration-300 z-20 ${
                    active === i
                      ? "-translate-y-[calc(50%_-_3px)] border-sba-gold shadow-[0_10px_28px_rgba(0,0,0,0.10)]"
                      : "border-sba-cream shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${active === i ? "bg-sba-gold/15" : "bg-sba-cream"}`}>
                      <b.icon size={16} className={`transition-colors ${active === i ? "text-sba-gold" : "text-sba-forest"}`} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h4 className="font-heading text-[13px] font-bold text-sba-navy leading-tight mb-0.5">{b.name}</h4>
                      <p className="text-[11px] text-sba-charcoal/60 font-body leading-snug">{b.desc}</p>
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Mobile vertical spine */}
            <div className="lg:hidden relative pl-12">
              <div className="absolute left-5 top-2 bottom-2 w-px bg-sba-gold/40" aria-hidden="true" />

              {/* Center node */}
              <div className="relative mb-4">
                <div className="absolute left-[-30px] top-1/2 -translate-y-1/2 w-6 h-px bg-sba-gold/40" aria-hidden="true" />
                <div className="rounded-2xl bg-sba-forest text-white px-5 py-4 text-center shadow-[0_8px_24px_rgba(30,77,52,0.2)]">
                  <div className="flex items-center justify-center gap-1.5 mb-1.5">
                    <TreePine size={15} className="text-sba-gold" strokeWidth={1.5} />
                    <span className="text-[10px] font-body font-semibold uppercase tracking-widest text-sba-gold">Center</span>
                  </div>
                  <h3 className="font-heading text-[15px] font-bold leading-tight mb-1">SowJoyner Branch Alliance</h3>
                  <p className="text-[10.5px] font-body text-white/70 tracking-wide">Housing • Opportunity • Community</p>
                </div>
              </div>

              {/* Branch nodes */}
              {branches.map((b, i) => (
                <div
                  key={b.name}
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  className="relative mb-3"
                >
                  <div
                    className={`absolute left-[-30px] top-1/2 -translate-y-1/2 w-6 h-px transition-colors ${active === i ? "bg-sba-gold" : "bg-sba-gold/40"}`}
                    aria-hidden="true"
                  />
                  <a
                    href={b.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block rounded-xl bg-white border px-4 py-3.5 transition-all duration-300 ${
                      active === i ? "border-sba-gold shadow-[0_6px_18px_rgba(0,0,0,0.08)]" : "border-sba-cream"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${active === i ? "bg-sba-gold/15" : "bg-sba-cream"}`}>
                        <b.icon size={16} className={`transition-colors ${active === i ? "text-sba-gold" : "text-sba-forest"}`} strokeWidth={1.5} />
                      </div>
                      <div>
                        <h4 className="font-heading text-[13px] font-bold text-sba-navy leading-tight mb-0.5">{b.name}</h4>
                        <p className="text-[11px] text-sba-charcoal/60 font-body leading-snug">{b.desc}</p>
                      </div>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}