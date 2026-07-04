import React from "react";
import { CheckCircle2, ShieldCheck } from "lucide-react";

const checklist = [
  "Clear service category",
  "Detailed services offered",
  "Years of experience",
  "Certifications or licenses",
  "Availability and location",
];

export default function ContractorsProfileStrength() {
  return (
    <section className="bg-sba-cream px-4 py-14 md:py-20">
      <div className="sba-container">
        <div className="max-w-2xl mb-8 md:mb-10">
          <p className="sba-label">Profile Strength</p>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-2">What Makes a Strong Contractor Profile?</h2>
          <div className="sba-gold-line mb-4" />
          <p className="text-base text-sba-charcoal/70 font-body leading-relaxed">
            The more complete your profile is, the easier it is for SBA to understand your services, experience, and potential fit.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left: profile strength card */}
          <div className="bg-white rounded-2xl border border-sba-cream p-6 md:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
            <div className="flex items-center gap-2.5 mb-5">
              <ShieldCheck size={18} className="text-sba-forest" strokeWidth={1.5} />
              <h3 className="font-heading text-lg font-bold text-sba-navy">Profile Strength Checklist</h3>
            </div>
            <ul className="space-y-3.5">
              {checklist.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="text-sba-forest flex-shrink-0" strokeWidth={1.75} />
                  <span className="text-[14px] font-body font-medium text-sba-charcoal/80">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-5 border-t border-sba-cream flex items-center justify-between">
              <span className="text-[12px] font-body font-semibold text-sba-charcoal/50">Completeness matters</span>
              <div className="w-28 h-1.5 rounded-full bg-sba-cream overflow-hidden">
                <div className="h-full w-[80%] rounded-full bg-sba-gold" />
              </div>
            </div>
          </div>

          {/* Right: text block */}
          <div>
            <div className="w-10 h-1 rounded-full bg-sba-gold mb-4" />
            <h3 className="font-heading text-xl md:text-2xl font-bold text-sba-navy mb-3 leading-tight">
              Help SBA Understand Where You Fit
            </h3>
            <p className="text-base text-sba-charcoal/70 font-body leading-relaxed mb-6">
              Contractor profiles help SBA review the type of work you provide, the industries you serve, your credentials, and your availability. This supports better alignment with future project, employer, and partner opportunities.
            </p>
            <a href="#register" className="btn-sba-primary">Create Your Profile</a>
          </div>
        </div>
      </div>
    </section>
  );
}