import React from "react";
import { Shield, Clock, RefreshCw, ClipboardCheck, Sparkles, Users, Info } from "lucide-react";

const features = [
  { icon: Shield, title: "Safe Accommodations", desc: "Clean, secure housing that prioritizes safety and well-being." },
  { icon: Clock, title: "Short-Term Structure", desc: "Organized stays designed around a temporary transition timeline." },
  { icon: RefreshCw, title: "Renewal Options", desc: "Eligible participants may extend stays based on program review." },
  { icon: ClipboardCheck, title: "Accountability", desc: "Clear expectations and guidelines that support positive outcomes." },
  { icon: Sparkles, title: "Dignity", desc: "Every accommodation respects the individual and their journey." },
  { icon: Users, title: "Supportive Connections", desc: "Access to workforce, community, and wellness resources." },
];

export default function HousingFeatures() {
  return (
    <section className="bg-white px-4 py-14 md:py-20">
      <div className="sba-container">
        <div className="max-w-2xl mb-8 md:mb-10">
          <p className="sba-label">Features</p>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-2">Housing Designed for Stability</h2>
          <div className="sba-gold-line" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mb-8">
          {features.map((f) => (
            <div
              key={f.title}
              className="group relative bg-white rounded-2xl border border-sba-cream p-6 h-full flex flex-col transition-all duration-200 hover:border-sba-gold hover:shadow-[0_10px_24px_rgba(0,0,0,0.07)] hover:-translate-y-1"
            >
              <div className="w-11 h-11 rounded-xl bg-sba-forest flex items-center justify-center mb-4 transition-colors group-hover:bg-sba-gold">
                <f.icon size={20} className="text-white group-hover:text-sba-forest transition-colors" strokeWidth={1.5} />
              </div>
              <h4 className="font-heading text-lg font-bold text-sba-navy mb-2">{f.title}</h4>
              <p className="text-sm text-sba-charcoal/60 font-body leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Housing terms callout */}
        <div className="bg-sba-cream rounded-2xl border border-sba-cream px-5 md:px-7 py-4 flex items-start gap-3 max-w-3xl mx-auto">
          <Info size={18} className="text-sba-gold flex-shrink-0 mt-0.5" strokeWidth={1.5} />
          <p className="text-[13px] text-sba-charcoal/65 font-body leading-relaxed">
            Housing terms may include an initial short-term stay with renewal options, such as 14-day periods, based on eligibility, compliance, availability, and program approval.
          </p>
        </div>
      </div>
    </section>
  );
}