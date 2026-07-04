import React from "react";
import { Monitor, Headphones, BarChart3, Shield, Truck, Package, Hotel, Wrench, Stethoscope, Globe, Sun } from "lucide-react";

const categories = [
  { icon: Monitor, label: "Administrative & Office", desc: "Office support, scheduling, coordination, and clerical roles." },
  { icon: Headphones, label: "Customer Service", desc: "Support, intake, and client-facing service roles." },
  { icon: BarChart3, label: "Sales & Marketing", desc: "Outreach, promotion, and business development roles." },
  { icon: Shield, label: "Insurance Professionals", desc: "Licensing, claims, and insurance service roles." },
  { icon: Truck, label: "Logistics & Transportation", desc: "Driving, dispatch, and delivery pathways." },
  { icon: Package, label: "Warehouse", desc: "Fulfillment, inventory, and distribution roles." },
  { icon: Hotel, label: "Hospitality", desc: "Lodging, events, and guest service roles." },
  { icon: Wrench, label: "Skilled Trades", desc: "Maintenance, repair, and hands-on technical work." },
  { icon: Stethoscope, label: "Healthcare Support", desc: "Clinical support and care-related roles." },
  { icon: Globe, label: "Remote Professionals", desc: "Work-from-home professional and administrative roles." },
  { icon: Sun, label: "Seasonal Labor", desc: "Short-term, harvest, and peak-period roles." },
];

export default function EmploymentCategories({ onSelect }) {
  return (
    <section className="bg-white px-4 py-14 md:py-20">
      <div className="sba-container">
        <div className="max-w-2xl mb-8 md:mb-10">
          <p className="sba-label">Categories</p>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-2">Explore Workforce Categories</h2>
          <div className="sba-gold-line mb-4" />
          <p className="text-base text-sba-charcoal/70 font-body leading-relaxed">
            SBA supports a range of workforce and contractor pathways across professional, service, trade, remote, and support roles.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
          {categories.map((c) => (
            <button
              key={c.label}
              type="button"
              onClick={() => onSelect && onSelect(c.label)}
              className="group text-left bg-white rounded-xl border border-sba-cream p-5 flex items-start gap-3.5 transition-all duration-200 hover:border-sba-gold hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] hover:-translate-y-0.5"
            >
              <div className="w-10 h-10 rounded-lg bg-sba-sage/15 flex items-center justify-center flex-shrink-0 transition-colors group-hover:bg-sba-gold/15">
                <c.icon size={18} className="text-sba-forest transition-colors group-hover:text-sba-gold" strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="font-heading text-[14.5px] font-bold text-sba-navy leading-tight mb-1">{c.label}</h4>
                <p className="text-[12px] text-sba-charcoal/55 font-body leading-snug">{c.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}