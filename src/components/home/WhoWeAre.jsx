import React from "react";
import { Home, Briefcase, Building2, Heart } from "lucide-react";

const connects = [
  { icon: Home, text: "Safe short-term housing" },
  { icon: Briefcase, text: "Employment and contractor pathways" },
  { icon: Building2, text: "Employer and business relationships" },
  { icon: Heart, text: "Community resources and support" },
];

export default function WhoWeAre() {
  return (
    <section className="bg-white">
      <div className="sba-container py-10 md:py-12 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left */}
          <div>
            <p className="sba-label">Who We Are</p>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy leading-tight mb-4">
              A Bridge Between Stability, Work, and Community
            </h2>
            <p className="text-[15px] text-sba-charcoal/70 font-body leading-relaxed mb-3">
              SowJoyner Branch Alliance is the workforce, housing, and community placement arm of the Yasharahla Ministries ecosystem. SBA helps people move through temporary seasons of transition with structure, dignity, opportunity, and support.
            </p>
            <div className="border-l-2 border-sba-gold pl-4 mt-4">
              <p className="text-sm text-sba-charcoal/60 font-body leading-relaxed">
                SBA meets people at the intersection of temporary housing, workforce readiness, and community care.
              </p>
            </div>
          </div>

          {/* Right card */}
          <div className="bg-sba-cream rounded-2xl p-5 md:p-6 border border-sba-cream">
            <h3 className="font-heading text-lg font-bold text-sba-navy mb-5">What SBA Connects</h3>
            <div className="space-y-3">
              {connects.map((c) => (
                <div key={c.text} className="flex items-center gap-4">
                  <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center flex-shrink-0 border border-sba-cream shadow-sm">
                    <c.icon size={16} className="text-sba-forest" strokeWidth={1.5} />
                  </div>
                  <p className="text-sm font-body text-sba-charcoal/75">{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}