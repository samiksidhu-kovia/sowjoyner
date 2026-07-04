import React from "react";
import { FileText, ClipboardCheck, KeyRound, CalendarCheck } from "lucide-react";

const steps = [
  { icon: FileText, label: "Submit Application" },
  { icon: ClipboardCheck, label: "SBA Reviews Eligibility" },
  { icon: KeyRound, label: "Availability Is Confirmed" },
  { icon: CalendarCheck, label: "Stay Terms Are Approved" },
];

export default function HousingPathwayStrip() {
  return (
    <section className="bg-sba-cream px-4 py-10 md:py-12">
      <div className="sba-container">
        <h2 className="font-heading text-xl md:text-2xl font-bold text-sba-navy text-center mb-7">
          How Housing Works
        </h2>

        {/* Desktop horizontal */}
        <div className="hidden md:flex items-center justify-center">
          {steps.map((s, i) => (
            <React.Fragment key={s.label}>
              <div className="flex flex-col items-center w-40">
                <div className="w-10 h-10 rounded-full bg-white border border-sba-cream flex items-center justify-center shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
                  <s.icon size={16} className="text-sba-forest" strokeWidth={1.5} />
                </div>
                <span className="mt-2.5 text-[12px] font-body font-semibold text-sba-charcoal/70 text-center leading-tight">
                  {s.label}
                </span>
                <span className="mt-1 text-[10px] font-heading font-bold text-sba-gold">{String(i + 1).padStart(2, "0")}</span>
              </div>
              {i < steps.length - 1 && (
                <div className="flex-1 max-w-[80px] h-px bg-sba-gold/40 mx-1 -mt-6" />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Mobile vertical */}
        <div className="md:hidden relative pl-12 space-y-4">
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-sba-gold/40" aria-hidden="true" />
          {steps.map((s, i) => (
            <div key={s.label} className="relative flex items-center gap-3">
              <div className="absolute -left-12 w-10 h-10 rounded-full bg-white border border-sba-cream flex items-center justify-center shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
                <s.icon size={16} className="text-sba-forest" strokeWidth={1.5} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-heading font-bold text-sba-gold">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[13px] font-body font-semibold text-sba-charcoal/75">{s.label}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}