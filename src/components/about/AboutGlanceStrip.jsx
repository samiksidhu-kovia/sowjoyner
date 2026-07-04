import React from "react";
import { Home, Briefcase, Wrench, Handshake, Heart } from "lucide-react";

const items = [
  { icon: Home, label: "Housing Stability" },
  { icon: Briefcase, label: "Workforce Pathways" },
  { icon: Wrench, label: "Contractor Network" },
  { icon: Handshake, label: "Business Partnerships" },
  { icon: Heart, label: "Community Support" },
];

export default function AboutGlanceStrip() {
  return (
    <section className="bg-white px-4 pb-12 md:pb-16">
      <div className="sba-container">
        <div className="bg-sba-cream rounded-2xl border border-sba-cream px-4 md:px-8 py-5">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
            {items.map((item, i) => (
              <React.Fragment key={item.label}>
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-white flex items-center justify-center flex-shrink-0">
                    <item.icon size={15} className="text-sba-forest" strokeWidth={1.75} />
                  </span>
                  <span className="text-[13px] md:text-sm font-body font-semibold text-sba-charcoal/80">{item.label}</span>
                </div>
                {i < items.length - 1 && (
                  <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-sba-gold flex-shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}