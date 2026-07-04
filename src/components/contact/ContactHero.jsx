import React from "react";
import { ArrowRight, Calendar, Mail, Phone, HelpCircle, Home, Briefcase, Users, Wrench, Handshake, Heart } from "lucide-react";

const infoRows = [
  { icon: HelpCircle, label: "General Questions" },
  { icon: Home, label: "Housing Support" },
  { icon: Briefcase, label: "Workforce Pathways" },
  { icon: Users, label: "Employer Staffing" },
  { icon: Handshake, label: "Partnerships" },
  { icon: Heart, label: "Community Support" },
];

const trustRow = ["Housing", "Workforce", "Partnerships", "Support"];

export default function ContactHero() {
  return (
    <section className="bg-white pt-10 md:pt-14 pb-10 md:pb-16 px-4">
      <div className="sba-container grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        {/* Left */}
        <div>
          <p className="sba-label">Contact SBA</p>
          <h1 className="font-heading text-3xl md:text-4xl lg:text-[2.6rem] font-bold text-sba-navy mb-4 leading-tight">
            Connect With SowJoyner Branch Alliance
          </h1>
          <p className="text-base text-sba-charcoal/70 font-body leading-relaxed mb-6 max-w-xl">
            Whether you need housing, work, staffing, partnership, contractor opportunities, or community support, SBA can help point you toward the right next step.
          </p>
          <div className="flex flex-wrap gap-3 mb-6">
            <a href="#send-message" className="btn-sba-primary inline-flex items-center gap-2">
              Send a Message <ArrowRight size={15} />
            </a>
            <a href="#schedule" className="btn-sba-outline inline-flex items-center gap-2">
              <Calendar size={15} /> Schedule a Conversation
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {trustRow.map((t, i) => (
              <React.Fragment key={t}>
                <span className="text-[12px] font-body font-semibold uppercase tracking-widest text-sba-charcoal/45">{t}</span>
                {i < trustRow.length - 1 && <span className="w-1 h-1 rounded-full bg-sba-gold/60" />}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Right — contact info card */}
        <div className="relative bg-white rounded-2xl border border-sba-cream p-6 md:p-7 shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
          <div className="absolute top-0 left-0 right-0 h-1 bg-sba-gold rounded-t-2xl" />
          <h3 className="font-heading text-lg font-bold text-sba-navy mb-4">How Can SBA Help?</h3>
          <ul className="space-y-2.5 mb-5">
            {infoRows.map((r) => (
              <li key={r.label} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-sba-sage/15 flex items-center justify-center flex-shrink-0">
                  <r.icon size={15} className="text-sba-forest" strokeWidth={1.5} />
                </div>
                <span className="text-sm font-body text-sba-charcoal/75">{r.label}</span>
              </li>
            ))}
          </ul>
          <div className="border-t border-sba-cream pt-4 space-y-2">
            <div className="flex items-center gap-2.5">
              <Mail size={14} className="text-sba-gold" />
              <a href="mailto:info@sowjoyner.org" className="text-sm font-body text-sba-charcoal/75 hover:text-sba-forest transition-colors">info@sowjoyner.org</a>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone size={14} className="text-sba-gold" />
              <span className="text-sm font-body text-sba-charcoal/75">(555) 123-4567</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}