import React from "react";
import { CheckCircle2 } from "lucide-react";

const impacts = [
  "Expand access to resources",
  "Support people in transition",
  "Connect with workforce pathways",
  "Strengthen community relationships",
  "Contribute to long-term impact",
];

export default function PartnersWhyPartner() {
  return (
    <section className="bg-sba-cream px-4 py-14 md:py-20">
      <div className="sba-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left text */}
          <div>
            <p className="sba-label">Why Partner</p>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-3 leading-tight">
              Build More Than a Referral Relationship
            </h2>
            <div className="sba-gold-line mb-4" />
            <p className="text-base text-sba-charcoal/70 font-body leading-relaxed">
              Partnership with SBA creates practical pathways for people to access housing, work, training, support, and long-term advancement. Every aligned partnership helps strengthen individuals, families, businesses, and communities.
            </p>
          </div>

          {/* Right: Partnership Impact card */}
          <div className="bg-white rounded-2xl border border-sba-cream p-6 md:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.04)] relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-sba-gold" />
            <h3 className="font-heading text-lg font-bold text-sba-navy mb-5 mt-1">Partnership Impact</h3>
            <ul className="space-y-3.5">
              {impacts.map((item) => (
                <li key={item} className="flex items-center gap-3 pb-3.5 border-b border-sba-cream last:border-0 last:pb-0">
                  <CheckCircle2 size={18} className="text-sba-forest flex-shrink-0" strokeWidth={1.75} />
                  <span className="text-[14px] font-body font-medium text-sba-charcoal/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}