import React from "react";

const steps = [
  { num: "01", title: "Start with Your Need", desc: "Identify what you need — housing, work, partnership, or support." },
  { num: "02", title: "Complete an Application", desc: "Fill out the appropriate form to share your situation and goals." },
  { num: "03", title: "Connect with SBA", desc: "Our team reviews your submission and reaches out to discuss next steps." },
  { num: "04", title: "Access Housing, Work, or Support", desc: "Get connected with the right resources, placements, or programs." },
  { num: "05", title: "Move Forward with Purpose", desc: "Build stability, grow professionally, and advance with dignity." },
];

export default function HowWeHelp() {
  return (
    <section className="bg-sba-cream">
      <div className="sba-container py-12 md:py-16 px-4">
        <div className="mb-8">
          <p className="sba-label">The Process</p>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-3">
            How SBA Helps You Move Forward
          </h2>
          <p className="text-sm md:text-base text-sba-charcoal/65 font-body leading-relaxed max-w-2xl">
            Every pathway begins with a simple step. SBA reviews each request with care and guides people toward the most appropriate next move.
          </p>
        </div>

        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-6 left-[10%] right-[10%] h-px bg-sba-gold/30" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-7 lg:gap-4">
            {steps.map((s) => (
              <div key={s.num} className="relative text-center">
                <div className="w-12 h-12 rounded-full bg-sba-forest text-white font-body font-bold text-sm flex items-center justify-center mx-auto mb-4 relative z-10">
                  {s.num}
                </div>
                <h4 className="font-heading text-[15px] font-bold text-sba-navy mb-2">{s.title}</h4>
                <p className="text-[13px] text-sba-charcoal/60 font-body leading-relaxed max-w-[200px] mx-auto">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}