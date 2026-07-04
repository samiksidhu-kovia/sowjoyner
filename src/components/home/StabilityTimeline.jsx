import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { AlertCircle, MessageSquarePlus, ClipboardCheck, Link2, TrendingUp } from "lucide-react";

const steps = [
  { icon: AlertCircle, title: "A Need Arises", desc: "Housing, work, relocation, staffing, or support becomes urgent." },
  { icon: MessageSquarePlus, title: "You Reach Out", desc: "Submit the right form or contact SBA so the team can understand your situation." },
  { icon: ClipboardCheck, title: "SBA Reviews the Pathway", desc: "Requests are reviewed based on eligibility, availability, compliance, timing, and fit." },
  { icon: Link2, title: "Connection Happens", desc: "SBA helps connect people with housing, workforce opportunities, business relationships, or support resources." },
  { icon: TrendingUp, title: "Forward Movement", desc: "The goal is structure, dignity, opportunity, and long-term advancement." },
];

function Card({ s, i }) {
  return (
    <div className="bg-white rounded-xl border border-sba-cream px-5 py-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] w-full">
      <div className="flex items-center gap-2 mb-1.5">
        <span className="inline-flex items-center justify-center min-w-[26px] h-[18px] px-1.5 rounded-full bg-sba-gold/15 text-sba-gold font-heading text-[11px] font-bold tracking-wide">
          {String(i + 1).padStart(2, "0")}
        </span>
        <h4 className="font-heading text-[15px] font-bold text-sba-navy">{s.title}</h4>
      </div>
      <p className="text-[13px] text-sba-charcoal/65 font-body leading-relaxed">{s.desc}</p>
    </div>
  );
}

function Marker({ icon: Icon }) {
  return (
    <div className="w-9 h-9 rounded-full bg-white border-2 border-sba-gold flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
      <Icon size={15} className="text-sba-forest" strokeWidth={1.5} />
    </div>
  );
}

export default function StabilityTimeline() {
  const reduceMotion = useReducedMotion();

  const reveal = {
    initial: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.25 },
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  };

  return (
    <section className="bg-sba-cream">
      <div className="sba-container py-12 md:py-16 px-4">
        <div className="mb-8 md:mb-10 max-w-2xl">
          <p className="sba-label">The Pathway</p>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-3">
            From Transition to Stability
          </h2>
          <p className="text-sm md:text-base text-sba-charcoal/65 font-body leading-relaxed">
            Every person's situation is different, but SBA uses a clear pathway to help people move from uncertainty toward structure, support, and opportunity.
          </p>
        </div>

        {/* Desktop: centered axis, alternating cards */}
        <div className="hidden md:block relative">
          {/* Dashed wavy vertical line */}
          <svg
            className="absolute left-1/2 -translate-x-1/2 top-0 h-full"
            width="40"
            viewBox="0 0 40 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M20 2 Q 30 12 20 22 Q 10 32 20 42 Q 30 52 20 62 Q 10 72 20 82 Q 30 92 20 98"
              stroke="#D4AF37"
              strokeWidth="2"
              strokeDasharray="5 7"
              fill="none"
              className="sba-wave-line"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {steps.map((s, i) => {
            const left = i % 2 === 0;
            return (
              <motion.div key={s.title} {...reveal} className="relative mb-6 last:mb-0">
                <div className="grid grid-cols-2">
                  {left ? (
                    <div className="pr-12 flex justify-end">
                      <div className="w-[440px] max-w-full">
                        <Card s={s} i={i} />
                      </div>
                    </div>
                  ) : (
                    <div className="col-start-2 pl-12">
                      <div className="w-[440px] max-w-full">
                        <Card s={s} i={i} />
                      </div>
                    </div>
                  )}
                </div>
                {/* Marker centered on axis at card midpoint */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                  <Marker icon={s.icon} />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile: single column, line + circles on the left */}
        <div className="md:hidden relative pl-14">
          {/* Dashed wavy vertical line on the left */}
          <svg
            className="absolute left-[18px] top-0 h-full -translate-x-1/2"
            width="24"
            viewBox="0 0 24 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M12 2 Q 20 12 12 22 Q 4 32 12 42 Q 20 52 12 62 Q 4 72 12 82 Q 20 92 12 98"
              stroke="#D4AF37"
              strokeWidth="2"
              strokeDasharray="5 7"
              fill="none"
              className="sba-wave-line"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {steps.map((s, i) => (
            <motion.div key={s.title} {...reveal} className="relative mb-5 last:mb-0">
              <div className="absolute left-[18px] top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                <Marker icon={s.icon} />
              </div>
              <Card s={s} i={i} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}