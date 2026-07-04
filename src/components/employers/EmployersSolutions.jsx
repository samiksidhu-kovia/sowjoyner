import React from "react";
import { Users, UserCheck, Wrench, Star, Sun, TrendingUp } from "lucide-react";

const solutions = [
  { icon: Users, title: "Temporary Workforce Support", desc: "Fill short-term roles with qualified, ready-to-work professionals." },
  { icon: UserCheck, title: "Permanent Hiring Support", desc: "Find long-term talent for your organization's growth." },
  { icon: Wrench, title: "Contractor Teams", desc: "Access skilled independent contractors for specialized projects." },
  { icon: Star, title: "Specialized Personnel", desc: "Connect with healthcare, logistics, admin, trade, and support professionals." },
  { icon: Sun, title: "Seasonal Staffing", desc: "Scale up for seasonal demand with dependable workers." },
  { icon: TrendingUp, title: "Workforce Scaling", desc: "Grow your team as your business or organization expands." },
];

export default function EmployersSolutions() {
  return (
    <section id="solutions" className="bg-white px-4 py-14 md:py-20">
      <div className="sba-container">
        <div className="max-w-2xl mb-8 md:mb-10">
          <p className="sba-label">Solutions</p>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-2">Business Staffing Solutions</h2>
          <div className="sba-gold-line mb-4" />
          <p className="text-base text-sba-charcoal/70 font-body leading-relaxed">
            SBA supports organizations that need dependable people, flexible staffing, contractor support, and workforce growth.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {solutions.map((s) => (
            <div
              key={s.title}
              className="group bg-white rounded-2xl border border-sba-cream p-6 h-full flex flex-col transition-all duration-200 hover:border-sba-gold hover:shadow-[0_10px_24px_rgba(0,0,0,0.07)] hover:-translate-y-1"
            >
              <div className="w-11 h-11 rounded-xl bg-sba-forest flex items-center justify-center mb-4 transition-colors group-hover:bg-sba-gold">
                <s.icon size={20} className="text-white group-hover:text-sba-forest transition-colors" strokeWidth={1.5} />
              </div>
              <h4 className="font-heading text-lg font-bold text-sba-navy mb-2">{s.title}</h4>
              <p className="text-sm text-sba-charcoal/60 font-body leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}