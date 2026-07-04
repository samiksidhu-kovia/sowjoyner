import React from "react";
import { Link } from "react-router-dom";
import { Truck, HeartHandshake, Users, CheckCircle } from "lucide-react";

const trust = [
  { icon: Truck, label: "Transportation" },
  { icon: HeartHandshake, label: "Food & Wellness" },
  { icon: Users, label: "Mentorship" },
];

const rows = [
  "Transportation assistance",
  "Food and wellness support",
  "Education and mentorship",
  "Partner programs",
];

export default function CommunitySupportHero() {
  return (
    <section className="bg-white pt-28 md:pt-32 pb-10 md:pb-14 px-4">
      <div className="sba-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left text */}
          <div className="lg:col-span-7">
            <p className="sba-label">Community Support</p>
            <h1 className="font-heading text-3xl md:text-4xl lg:text-[2.85rem] font-bold text-sba-navy leading-[1.1] mb-4">
              Support Resources That Help People Move Forward
            </h1>
            <p className="text-base text-sba-charcoal/70 font-body leading-relaxed max-w-xl mb-6">
              SBA helps connect participants with supportive resources that encourage stability, wellness, education, transportation access, mentorship, family support, and community connection.
            </p>
            <div className="flex flex-wrap gap-3 mb-6">
              <a href="#request-support" className="btn-sba-primary">Request Support</a>
              <Link to="/contact" className="btn-sba-outline">Contact SBA</Link>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {trust.map((t) => (
                <div key={t.label} className="flex items-center gap-2">
                  <t.icon size={14} className="text-sba-gold" strokeWidth={1.75} />
                  <span className="text-[12.5px] font-body font-semibold text-sba-charcoal/65">{t.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Support pathway visual card */}
          <div className="lg:col-span-5">
            <div className="relative bg-white rounded-2xl border border-sba-cream p-6 md:p-7 shadow-[0_8px_24px_rgba(0,0,0,0.06)] overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-sba-gold" />
              <div className="flex items-center gap-2 mb-1.5 mt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-sba-gold" />
                <h3 className="font-heading text-lg font-bold text-sba-navy">Support With Direction</h3>
              </div>
              <p className="text-[13px] text-sba-charcoal/65 font-body leading-relaxed mb-5">
                Tell SBA what kind of support you need, and the team can help point you toward the appropriate resource pathway when available.
              </p>
              <ul className="space-y-3">
                {rows.map((r) => (
                  <li key={r} className="flex items-center gap-3 pb-3 border-b border-sba-cream last:border-0 last:pb-0">
                    <div className="w-7 h-7 rounded-lg bg-sba-forest flex items-center justify-center flex-shrink-0">
                      <CheckCircle size={14} className="text-sba-gold" strokeWidth={1.75} />
                    </div>
                    <span className="text-[14px] font-body font-medium text-sba-charcoal/80">{r}</span>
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