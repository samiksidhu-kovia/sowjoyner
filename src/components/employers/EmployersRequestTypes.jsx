import React from "react";
import { Info } from "lucide-react";

const types = ["Temporary", "Permanent", "Contract", "Seasonal", "Remote", "Specialized", "On-Site", "Project-Based"];

export default function EmployersRequestTypes() {
  return (
    <section className="bg-sba-cream px-4 py-12 md:py-16">
      <div className="sba-container">
        <div className="max-w-3xl mx-auto text-center">
          <p className="sba-label">Request Types</p>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-2">Request Types May Include</h2>
          <div className="sba-gold-line mx-auto mb-6" />
          <div className="flex flex-wrap justify-center gap-2.5 mb-5">
            {types.map((t) => (
              <span
                key={t}
                className="inline-flex items-center px-4 py-2 rounded-full bg-white border border-sba-cream text-[13px] font-body font-semibold text-sba-forest shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="inline-flex items-start gap-2.5 bg-white/60 rounded-lg px-4 py-3 max-w-xl">
            <Info size={15} className="text-sba-gold flex-shrink-0 mt-0.5" strokeWidth={1.5} />
            <p className="text-[12.5px] text-sba-charcoal/60 font-body leading-relaxed text-left">
              Staffing support is subject to worker availability, role requirements, partner fit, review, and approval.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}