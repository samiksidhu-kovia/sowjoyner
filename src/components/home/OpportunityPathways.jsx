import React from "react";
import { ArrowRight, Heart, Truck, Headset, Wrench, UtensilsCrossed, Briefcase } from "lucide-react";

const pathways = [
  {
    icon: Heart,
    title: "Healthcare Support",
    desc: "Medical assignment support, care support roles, and related professional pathways.",
    tags: ["Full-Time", "Contract", "Temporary"],
  },
  {
    icon: Truck,
    title: "Logistics & Transportation",
    desc: "Transportation, dispatch, delivery, freight, and mobility support opportunities.",
    tags: ["Full-Time", "Part-Time", "Seasonal"],
  },
  {
    icon: Headset,
    title: "Administrative & Remote",
    desc: "Office support, appointment setting, customer service, and remote professional roles.",
    tags: ["Remote", "Part-Time", "Full-Time"],
  },
  {
    icon: Wrench,
    title: "Skilled Trades",
    desc: "Hands-on work, maintenance support, construction-adjacent roles, and trade helper opportunities.",
    tags: ["Full-Time", "Contract", "Temporary"],
  },
  {
    icon: UtensilsCrossed,
    title: "Hospitality & Service",
    desc: "Guest support, food service, event support, and hospitality-related roles.",
    tags: ["Part-Time", "Seasonal", "Temporary"],
  },
  {
    icon: Briefcase,
    title: "Business & Sales",
    desc: "Sales, marketing, insurance, customer outreach, and business development pathways.",
    tags: ["Full-Time", "Remote", "Contract"],
  },
];

export default function OpportunityPathways() {
  return (
    <section className="bg-white">
      <div className="sba-container py-12 md:py-16 px-4">
        <div className="mb-8 md:mb-10 max-w-2xl">
          <p className="sba-label">Opportunities</p>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-3 leading-tight">
            Current Opportunity Pathways
          </h2>
          <p className="text-sm md:text-base text-sba-charcoal/65 font-body leading-relaxed">
            Explore the types of workforce and contractor opportunities SBA may help connect through its ecosystem and partner network.
          </p>
        </div>

        {/* Board container */}
        <div className="bg-sba-cream/50 rounded-2xl border border-sba-cream p-5 md:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {pathways.map((p) => (
              <div
                key={p.title}
                className="group bg-white rounded-xl border border-sba-cream p-5 h-full flex flex-col transition-all duration-300 hover:border-sba-gold hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-sba-cream flex items-center justify-center flex-shrink-0">
                    <p.icon size={18} className="text-sba-forest" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-heading text-[15px] font-bold text-sba-navy leading-tight">{p.title}</h3>
                </div>

                <p className="text-[13px] text-sba-charcoal/65 font-body leading-relaxed mb-4">{p.desc}</p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-full text-[10.5px] font-body font-semibold bg-sba-cream text-sba-forest border border-sba-cream"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href="/employment"
                  className="mt-auto inline-flex items-center gap-1.5 text-[13px] font-body font-semibold text-sba-forest group-hover:text-sba-gold transition-colors"
                >
                  View Opportunities
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>
            ))}
          </div>

          {/* Disclaimer */}
          <p className="mt-6 text-center text-[11.5px] text-sba-charcoal/50 font-body italic">
            Opportunities are subject to availability, eligibility, partner needs, and approval.
          </p>
        </div>
      </div>
    </section>
  );
}