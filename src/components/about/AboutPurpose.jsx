import React from "react";

const steps = [
  { num: "01", label: "Stability", desc: "A safe place to land" },
  { num: "02", label: "Opportunity", desc: "Meaningful work and growth" },
  { num: "03", label: "Support", desc: "Relationships and resources" },
  { num: "04", label: "Advancement", desc: "Long-term forward motion" },
];

export default function AboutPurpose() {
  return (
    <section className="bg-sba-cream px-4 py-14 md:py-20">
      <div className="sba-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left text */}
          <div className="lg:col-span-6">
            <p className="sba-label">Our Purpose</p>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-4 leading-tight">
              Why SBA Exists
            </h2>
            <div className="sba-gold-line mb-5" />
            <p className="text-base text-sba-charcoal/70 font-body leading-relaxed">
              SBA exists to create a bridge between housing stability, meaningful work, and long-term personal advancement. The goal is not only to provide a place to stay or a job lead, but to help people regain structure, access opportunity, build relationships, and move forward with purpose.
            </p>
          </div>

          {/* Right — vertical bridge pathway */}
          <div className="lg:col-span-6">
            <div className="relative bg-white rounded-2xl border border-sba-cream p-6 md:p-8 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
              {/* dashed connector */}
              <svg
                className="absolute left-[42px] top-12 bottom-12"
                width="2"
                height="calc(100% - 96px)"
                aria-hidden="true"
                preserveAspectRatio="none"
              >
                <line x1="1" y1="0" x2="1" y2="100%" stroke="#D4AF37" strokeWidth="1.5" strokeDasharray="5 5" />
              </svg>
              <div className="space-y-5">
                {steps.map((s) => (
                  <div key={s.num} className="flex items-center gap-4 relative">
                    <span className="relative z-10 w-9 h-9 rounded-full bg-sba-forest text-white flex items-center justify-center font-heading text-xs font-bold flex-shrink-0 ring-4 ring-white">
                      {s.num}
                    </span>
                    <div>
                      <h4 className="font-heading text-base font-bold text-sba-navy leading-tight">{s.label}</h4>
                      <p className="text-[13px] text-sba-charcoal/60 font-body">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}