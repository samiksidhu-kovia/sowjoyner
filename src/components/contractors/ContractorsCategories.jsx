import React from "react";
import { Truck, Stethoscope, Monitor, Wrench, Hotel, BarChart3, Package, Briefcase } from "lucide-react";

const categories = [
  { icon: Truck, name: "Transportation Contractors", desc: "Delivery, dispatch, freight, mobility, and logistics support." },
  { icon: Stethoscope, name: "Healthcare Support Professionals", desc: "Care support, medical assignment support, and related service pathways." },
  { icon: Monitor, name: "Admin & Remote Professionals", desc: "Office support, scheduling, customer service, and remote work." },
  { icon: Wrench, name: "Skilled Trades Contractors", desc: "Hands-on project support, maintenance, construction-adjacent work, and repairs." },
  { icon: Hotel, name: "Hospitality Contractors", desc: "Guest services, food service, event support, and hospitality operations." },
  { icon: BarChart3, name: "Sales & Marketing Contractors", desc: "Outreach, lead generation, sales support, campaigns, and client communication." },
  { icon: Package, name: "Logistics & Warehouse Contractors", desc: "Warehouse, inventory, packing, fulfillment, and operations support." },
  { icon: Briefcase, name: "Business Service Providers", desc: "Professional services, consulting, admin systems, and business support." },
];

export default function ContractorsCategories() {
  return (
    <section id="categories" className="bg-white px-4 py-14 md:py-20">
      <div className="sba-container">
        <div className="max-w-2xl mb-8 md:mb-10">
          <p className="sba-label">Categories</p>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-2">Contractor Categories</h2>
          <div className="sba-gold-line mb-4" />
          <p className="text-base text-sba-charcoal/70 font-body leading-relaxed">
            SBA may support independent professionals across service, trade, logistics, healthcare, remote, and business support categories.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((c) => (
            <div
              key={c.name}
              className="group bg-white rounded-xl border border-sba-cream p-5 h-full flex flex-col transition-all duration-200 hover:border-sba-gold hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] hover:-translate-y-1"
            >
              <div className="w-10 h-10 rounded-lg bg-sba-sage/15 flex items-center justify-center mb-3 transition-colors group-hover:bg-sba-gold/15">
                <c.icon size={18} className="text-sba-forest transition-colors group-hover:text-sba-gold" strokeWidth={1.5} />
              </div>
              <h4 className="font-heading text-[14.5px] font-bold text-sba-navy mb-1.5 leading-tight">{c.name}</h4>
              <p className="text-[12.5px] text-sba-charcoal/60 font-body leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}