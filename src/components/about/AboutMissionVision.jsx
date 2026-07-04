import React from "react";
import { Target, Eye } from "lucide-react";

const cards = [
  {
    icon: Target,
    eyebrow: "Our Mission",
    title: "Empowering People Through Opportunity",
    text: "To empower individuals through employment, education, entrepreneurship, transitional housing, and strategic partnerships while generating sustainable economic activity that strengthens families and supports the charitable mission of Yasharahla Ministries.",
  },
  {
    icon: Eye,
    eyebrow: "Our Vision",
    title: "A Nationwide Alliance for Growth",
    text: "To become a nationwide, and eventually international, network where businesses can confidently find qualified workers, independent contractors can discover consistent opportunities, entrepreneurs can access resources to launch and grow, and families can find support during seasons of transition.",
  },
];

export default function AboutMissionVision() {
  return (
    <section id="mission" className="bg-white px-4 py-14 md:py-20">
      <div className="sba-container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {cards.map((c) => (
            <div key={c.eyebrow} className="relative bg-white rounded-2xl border border-sba-cream p-7 md:p-8 shadow-[0_1px_3px_rgba(0,0,0,0.04)] h-full flex flex-col">
              <div className="absolute top-0 left-7 right-7 h-[3px] bg-sba-gold rounded-full" />
              <div className="w-12 h-12 rounded-xl bg-sba-sage/15 flex items-center justify-center mb-5">
                <c.icon size={22} className="text-sba-forest" strokeWidth={1.5} />
              </div>
              <p className="text-xs font-body font-semibold uppercase tracking-widest text-sba-gold mb-2">{c.eyebrow}</p>
              <h2 className="font-heading text-xl md:text-2xl font-bold text-sba-navy mb-3 leading-tight">{c.title}</h2>
              <div className="sba-gold-line mb-4" />
              <p className="text-sm md:text-[15px] text-sba-charcoal/70 font-body leading-relaxed">{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}