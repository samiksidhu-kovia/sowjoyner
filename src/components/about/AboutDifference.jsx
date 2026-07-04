import React from "react";
import { Layers, Home, Users, Network, Target, TrendingUp } from "lucide-react";

const differentiators = [
  { icon: Layers, title: "More Than Staffing", desc: "SBA connects people to housing, training, and community, not just jobs." },
  { icon: Home, title: "More Than Housing", desc: "We pair housing with workforce opportunity and community support." },
  { icon: Users, title: "Relationship-Based", desc: "Every connection is built on trust, respect, and genuine partnership." },
  { icon: Network, title: "Ecosystem Connected", desc: "SBA works within a network of organizations serving diverse needs." },
  { icon: Target, title: "Purpose Driven", desc: "Every decision is guided by a commitment to lasting impact." },
  { icon: TrendingUp, title: "Built for Long-Term Impact", desc: "We focus on sustainable pathways, not temporary fixes." },
];

export default function AboutDifference() {
  return (
    <section className="bg-white px-4 py-14 md:py-20">
      <div className="sba-container">
        <div className="mb-8 md:mb-10">
          <p className="sba-label">Our Difference</p>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-2">What Makes SBA Different</h2>
          <div className="sba-gold-line" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {differentiators.map((d) => (
            <div
              key={d.title}
              className="group relative bg-white rounded-2xl border border-sba-cream p-6 transition-all duration-200 h-full flex flex-col hover:border-sba-forest hover:shadow-[0_12px_28px_rgba(0,0,0,0.08)] hover:-translate-y-1"
            >
              <span className="absolute top-0 left-6 right-6 h-[2px] bg-sba-gold rounded-full scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              <div className="w-12 h-12 rounded-xl bg-sba-sage/15 flex items-center justify-center mb-4 transition-colors group-hover:bg-sba-gold/15">
                <d.icon size={22} className="text-sba-forest transition-colors group-hover:text-sba-gold" strokeWidth={1.5} />
              </div>
              <h4 className="font-heading text-lg font-bold text-sba-navy mb-2">{d.title}</h4>
              <p className="text-sm text-sba-charcoal/60 font-body leading-relaxed">{d.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}