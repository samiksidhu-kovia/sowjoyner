import React from "react";
import { AlertCircle } from "lucide-react";

const notes = [
  "Housing is subject to availability",
  "Applications require review",
  "Approval is not guaranteed",
  "Renewal options may depend on compliance and program approval",
];

export default function HousingIntro() {
  return (
    <section className="bg-white px-4 py-14 md:py-20">
      <div className="sba-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left text */}
          <div className="lg:col-span-7">
            <p className="sba-label">Our Approach</p>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-3 leading-tight">
              Housing Designed for Stability, Dignity, and Accountability
            </h2>
            <div className="sba-gold-line mb-5" />
            <p className="text-base text-sba-charcoal/70 font-body leading-relaxed">
              SBA housing is designed to support stability during temporary seasons of transition. The goal is to provide more than a place to stay. SBA helps create a structured environment where approved participants can regain footing, stay connected to opportunity, and move forward with purpose.
            </p>
          </div>

          {/* Right — Important to Know card */}
          <div className="lg:col-span-5">
            <div className="relative bg-white rounded-2xl border border-sba-cream p-6 md:p-7 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
              <div className="absolute top-0 left-6 right-6 h-[3px] bg-sba-gold rounded-full" />
              <div className="flex items-center gap-2 mb-4">
                <AlertCircle size={18} className="text-sba-forest" strokeWidth={1.5} />
                <h3 className="font-heading text-lg font-bold text-sba-navy">Important to Know</h3>
              </div>
              <ul className="space-y-3">
                {notes.map((n) => (
                  <li key={n} className="flex items-start gap-2.5">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-sba-gold flex-shrink-0" />
                    <span className="text-[13.5px] text-sba-charcoal/70 font-body leading-relaxed">{n}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}