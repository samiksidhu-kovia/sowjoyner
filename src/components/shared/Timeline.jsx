import React from "react";

export default function Timeline({ steps }) {
  return (
    <div className="relative max-w-[980px] mx-auto">
      {/* One continuous wavy dashed line — stretching div lets the SVG fill full height */}
      <div
        className="absolute top-0 bottom-0 left-[24px] md:left-[30px] -translate-x-1/2 w-[20px] pointer-events-none"
        aria-hidden="true"
        style={{ opacity: 0.9 }}
      >
        <svg className="w-full h-full" viewBox="0 0 20 100" preserveAspectRatio="none">
          <path
            d="M10 0 Q 14 8 10 16 Q 6 24 10 32 Q 14 40 10 48 Q 6 56 10 64 Q 14 72 10 80 Q 6 88 10 96 L10 100"
            stroke="#D4AF37"
            strokeWidth="2"
            strokeDasharray="4 5"
            fill="none"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      <div className="space-y-6 md:space-y-7">
        {steps.map((s, i) => (
          <div key={s.title} className="relative flex items-stretch gap-5 md:gap-8">
            {/* Icon column */}
            <div className="relative w-[48px] md:w-[60px] flex-shrink-0 flex items-center justify-center">
              <div className="w-[44px] h-[44px] rounded-full bg-white border-2 border-sba-gold flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.06)] z-10">
                <s.icon size={17} className="text-sba-forest" strokeWidth={1.5} />
              </div>
            </div>

            {/* Card column */}
            <div className="flex-1 bg-white rounded-2xl border border-sba-cream px-6 py-5 md:py-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
              <div className="flex items-center gap-2.5 mb-1.5">
                <span className="text-[11px] font-heading font-bold text-sba-gold tracking-wide">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h4 className="font-heading text-[15px] md:text-base font-bold text-sba-navy leading-tight">
                  {s.title}
                </h4>
              </div>
              <p className="text-[13px] md:text-[13.5px] text-sba-charcoal/65 font-body leading-relaxed">
                {s.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}