import React from "react";
import { Store, HeartHandshake, Church, Users, Truck, Stethoscope, Hotel, Building2 } from "lucide-react";

const groups = [
  { icon: Store, title: "Small Businesses" },
  { icon: HeartHandshake, title: "Nonprofits" },
  { icon: Church, title: "Ministry Initiatives" },
  { icon: Users, title: "Community Organizations" },
  { icon: Truck, title: "Logistics & Transportation Teams" },
  { icon: Stethoscope, title: "Healthcare Support Organizations" },
  { icon: Hotel, title: "Hospitality & Service Businesses" },
  { icon: Building2, title: "Administrative & Remote Teams" },
];

export default function EmployersWhoSupported() {
  return (
    <section className="bg-sba-cream px-4 py-14 md:py-20">
      <div className="sba-container">
        <div className="max-w-2xl mb-8 md:mb-10">
          <p className="sba-label">Who We Support</p>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-2">Who SBA Supports</h2>
          <div className="sba-gold-line mb-4" />
          <p className="text-base text-sba-charcoal/70 font-body leading-relaxed">
            SBA can support a range of organizations looking for dependable workforce connections.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {groups.map((g) => (
            <div
              key={g.title}
              className="group bg-white rounded-xl border border-sba-cream p-4 flex items-center gap-3 transition-all duration-200 hover:border-sba-gold hover:shadow-[0_6px_16px_rgba(0,0,0,0.05)] hover:-translate-y-0.5"
            >
              <div className="w-10 h-10 rounded-lg bg-sba-sage/15 flex items-center justify-center flex-shrink-0 transition-colors group-hover:bg-sba-gold/15">
                <g.icon size={18} className="text-sba-forest transition-colors group-hover:text-sba-gold" strokeWidth={1.5} />
              </div>
              <span className="font-heading text-[13.5px] font-bold text-sba-navy leading-tight">{g.title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}