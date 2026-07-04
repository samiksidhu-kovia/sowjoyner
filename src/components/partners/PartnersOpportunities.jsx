import React from "react";
import { Home, Briefcase, GraduationCap, Truck, Leaf, BookOpen, Building2, Users } from "lucide-react";

const partnerTypes = [
  { icon: Home, title: "Housing Partnerships", desc: "Provide or manage transitional housing properties." },
  { icon: Briefcase, title: "Employer Partnerships", desc: "Hire SBA-connected workers and contractors." },
  { icon: GraduationCap, title: "Training & Education Partners", desc: "Offer learning, certifications, and skill-building programs." },
  { icon: Truck, title: "Transportation Partners", desc: "Provide mobility support for workers and participants." },
  { icon: Leaf, title: "Food & Wellness Partners", desc: "Support nutrition, wellness, and health resources." },
  { icon: BookOpen, title: "Ministry & Nonprofit Partners", desc: "Collaborate on community and charitable initiatives." },
  { icon: Building2, title: "Business Service Partners", desc: "Offer financial, legal, operational, or professional support services." },
  { icon: Users, title: "Community Outreach Partners", desc: "Extend SBA's reach through local relationships and programs." },
];

export default function PartnersOpportunities() {
  return (
    <section id="opportunities" className="bg-white px-4 py-14 md:py-20">
      <div className="sba-container">
        <div className="max-w-2xl mb-8 md:mb-10">
          <p className="sba-label">Opportunities</p>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-2">Partnership Opportunities</h2>
          <div className="sba-gold-line mb-4" />
          <p className="text-base text-sba-charcoal/70 font-body leading-relaxed">
            SBA welcomes aligned organizations that can help create stable housing, workforce access, business growth, education, wellness, transportation, ministry support, and community impact.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {partnerTypes.map((p) => (
            <div
              key={p.title}
              className="group bg-white rounded-xl border border-sba-cream p-5 h-full flex flex-col transition-all duration-200 hover:border-sba-gold hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] hover:-translate-y-1"
            >
              <div className="w-10 h-10 rounded-lg bg-sba-gold/10 flex items-center justify-center mb-3 transition-colors group-hover:bg-sba-gold/20">
                <p.icon size={18} className="text-sba-gold transition-colors group-hover:text-sba-forest" strokeWidth={1.5} />
              </div>
              <h4 className="font-heading text-[14.5px] font-bold text-sba-navy mb-1.5 leading-tight">{p.title}</h4>
              <p className="text-[12.5px] text-sba-charcoal/60 font-body leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}