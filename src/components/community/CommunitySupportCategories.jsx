import React from "react";
import { Truck, Apple, Heart, GraduationCap, Users, TrendingUp, DollarSign, Home as HomeIcon } from "lucide-react";

const categories = [
  { icon: Truck, name: "Transportation Assistance", desc: "Support for work, appointments, and essential travel needs." },
  { icon: Apple, name: "Food Support", desc: "Connections to food security, nutrition, and community food partners." },
  { icon: Heart, name: "Wellness Services", desc: "Supportive wellness, care, and stability resources." },
  { icon: GraduationCap, name: "Education", desc: "Learning pathways, skill-building, and development resources." },
  { icon: Users, name: "Mentorship", desc: "Guidance, encouragement, and relationship-based support." },
  { icon: TrendingUp, name: "Career Development", desc: "Resume help, interview preparation, and workforce readiness." },
  { icon: DollarSign, name: "Financial Literacy", desc: "Basic budgeting, planning, and financial education resources." },
  { icon: HomeIcon, name: "Family Support", desc: "Connections that support families navigating temporary transition." },
];

export default function CommunitySupportCategories() {
  return (
    <section className="bg-white px-4 py-14 md:py-20">
      <div className="sba-container">
        <div className="max-w-2xl mb-8 md:mb-10">
          <p className="sba-label">Support Pathways</p>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-2">Support Pathways</h2>
          <div className="sba-gold-line mb-4" />
          <p className="text-base text-sba-charcoal/70 font-body leading-relaxed">
            Available resources may vary by location, eligibility, partner participation, and program availability.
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