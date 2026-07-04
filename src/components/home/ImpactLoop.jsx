import React from "react";
import { Home, Handshake, Building2, TrendingUp, Heart, Repeat } from "lucide-react";

const steps = [
  { num: 1, icon: Home, title: "People Need Stability", desc: "A person or family needs housing, work, or support." },
  { num: 2, icon: Handshake, title: "SBA Connects Housing & Work", desc: "SBA helps guide people toward the right pathway." },
  { num: 3, icon: Building2, title: "Businesses Gain Support", desc: "Partners access dependable workforce connections." },
  { num: 4, icon: TrendingUp, title: "Economic Activity Grows", desc: "Work and commerce create momentum." },
  { num: 5, icon: Heart, title: "Communities Receive Support", desc: "Growth helps strengthen outreach and care." },
];

// Desktop node positions (px from center, on a ~220px radius circle)
const positions = [
  { x: 0, y: -240 },
  { x: 228, y: -74 },
  { x: 142, y: 195 },
  { x: -142, y: 195 },
  { x: -228, y: -74 },
];

export default function ImpactLoop() {
  return (
    <section className="bg-sba-cream">
      <div className="sba-container sba-section">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="sba-label">How It Works</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-sba-navy mb-4 leading-tight">The SBA Impact Loop</h2>
          <p className="text-base text-sba-charcoal/70 font-body leading-relaxed">
            SBA is designed so opportunity does not stop with one placement. Work, housing, business partnerships, and community support all strengthen one another.
          </p>
        </div>

        {/* Desktop circular loop */}
        <div className="hidden md:block relative w-full max-w-4xl mx-auto h-[640px]">
          {/* dashed ring */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full border-2 border-dashed border-sba-sage/60" aria-hidden="true" />
          {/* center */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[130px] h-[130px] rounded-full bg-sba-forest text-white flex flex-col items-center justify-center text-center px-4 shadow-[0_8px_28px_rgba(30,77,52,0.25)]">
            <Repeat size={22} className="text-sba-gold mb-1.5" strokeWidth={1.5} />
            <span className="text-[11px] font-body font-semibold uppercase tracking-widest text-sba-gold mb-0.5">The Loop</span>
            <span className="text-[11px] font-body text-white/80 leading-tight">continues with every placement</span>
          </div>
          {/* nodes */}
          {steps.map((s, i) => {
            const p = positions[i];
            return (
              <div
                key={s.num}
                style={{ left: `calc(50% + ${p.x}px)`, top: `calc(50% + ${p.y}px)`, transform: "translate(-50%, -50%)" }}
                className="absolute w-[210px]"
              >
                <div className="bg-white rounded-2xl border border-sba-cream px-4 py-3.5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-sba-forest text-white flex items-center justify-center font-body font-bold text-xs">{s.num}</div>
                    <div className="w-8 h-8 rounded-lg bg-sba-gold/15 flex items-center justify-center">
                      <s.icon size={16} className="text-sba-forest" strokeWidth={1.5} />
                    </div>
                  </div>
                  <h4 className="font-heading text-[13.5px] font-bold text-sba-navy leading-tight mb-1">{s.title}</h4>
                  <p className="text-[11.5px] text-sba-charcoal/60 font-body leading-snug">{s.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile vertical stack */}
        <div className="md:hidden relative pl-12">
          <div className="absolute left-5 top-3 bottom-3 w-px bg-sba-gold/40" aria-hidden="true" />
          {steps.map((s) => (
            <div key={s.num} className="relative mb-4">
              <div className="absolute left-[-30px] top-1/2 -translate-y-1/2 w-6 h-px bg-sba-gold/40" aria-hidden="true" />
              <div className="bg-white rounded-2xl border border-sba-cream px-4 py-3.5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-sba-forest text-white flex items-center justify-center font-body font-bold text-xs">{s.num}</div>
                  <div className="w-8 h-8 rounded-lg bg-sba-gold/15 flex items-center justify-center">
                    <s.icon size={16} className="text-sba-forest" strokeWidth={1.5} />
                  </div>
                  <h4 className="font-heading text-sm font-bold text-sba-navy leading-tight">{s.title}</h4>
                </div>
                <p className="text-[12.5px] text-sba-charcoal/60 font-body leading-snug">{s.desc}</p>
              </div>
            </div>
          ))}
          <div className="relative mt-2">
            <div className="absolute left-[-30px] top-1/2 -translate-y-1/2 w-6 h-px bg-sba-gold/40" aria-hidden="true" />
            <div className="rounded-2xl bg-sba-forest text-white px-4 py-3 flex items-center gap-2">
              <Repeat size={16} className="text-sba-gold flex-shrink-0" strokeWidth={1.5} />
              <span className="text-[12px] font-body text-white/90">The loop continues with every placement.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}