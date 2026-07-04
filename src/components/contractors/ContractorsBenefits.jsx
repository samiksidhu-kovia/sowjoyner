import React from "react";
import { UserCheck, FolderOpen, Award, BookOpen, Building2, TrendingUp } from "lucide-react";

const benefits = [
  { icon: UserCheck, title: "Build a Professional Profile", desc: "Showcase your skills, services, experience, and availability." },
  { icon: FolderOpen, title: "Receive Project Opportunities", desc: "Be considered for relevant contract and project-based work." },
  { icon: Award, title: "Manage Certifications", desc: "Keep credentials visible and current for review." },
  { icon: BookOpen, title: "Access Educational Resources", desc: "Grow your professional knowledge and business readiness." },
  { icon: Building2, title: "Connect with Businesses", desc: "Build relationships with employers, partners, and organizations." },
  { icon: TrendingUp, title: "Grow Within the Alliance", desc: "Expand your reach through SBA's broader ecosystem." },
];

export default function ContractorsBenefits() {
  return (
    <section className="bg-white px-4 py-14 md:py-20">
      <div className="sba-container">
        <div className="max-w-2xl mb-8 md:mb-10">
          <p className="sba-label">Benefits</p>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-2">Why Join as a Contractor</h2>
          <div className="sba-gold-line mb-4" />
          <p className="text-base text-sba-charcoal/70 font-body leading-relaxed">
            SBA helps independent professionals present their capabilities, stay organized, and connect with future project and business pathways.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="group bg-white rounded-2xl border border-sba-cream p-6 h-full flex flex-col transition-all duration-200 hover:border-sba-gold hover:shadow-[0_10px_24px_rgba(0,0,0,0.07)] hover:-translate-y-1"
            >
              <div className="w-11 h-11 rounded-xl bg-sba-forest flex items-center justify-center mb-4 transition-colors group-hover:bg-sba-gold">
                <b.icon size={20} className="text-white group-hover:text-sba-forest transition-colors" strokeWidth={1.5} />
              </div>
              <h4 className="font-heading text-lg font-bold text-sba-navy mb-2">{b.title}</h4>
              <p className="text-sm text-sba-charcoal/60 font-body leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}