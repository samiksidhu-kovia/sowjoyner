import React from "react";
import { Briefcase, Award, Handshake } from "lucide-react";

const trust = [
  { icon: Briefcase, label: "Flexible Opportunities" },
  { icon: Award, label: "Professional Profiles" },
  { icon: Handshake, label: "Business Connections" },
];

export default function ContractorsHero() {
  return (
    <section className="bg-white pt-28 md:pt-32 pb-10 md:pb-14 px-4">
      <div className="sba-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left text */}
          <div className="lg:col-span-7">
            <p className="sba-label">Independent Contractors</p>
            <h1 className="font-heading text-3xl md:text-4xl lg:text-[2.85rem] font-bold text-sba-navy leading-[1.1] mb-4">
              Build Your Contractor Profile and Access New Opportunities
            </h1>
            <p className="text-base text-sba-charcoal/70 font-body leading-relaxed max-w-xl mb-6">
              SBA supports independent professionals who want flexible work, project opportunities, professional growth, and stronger business relationships across the alliance network.
            </p>
            <div className="flex flex-wrap gap-3 mb-6">
              <a href="#register" className="btn-sba-primary">Create Contractor Profile</a>
              <a href="#categories" className="btn-sba-outline">Explore Contractor Categories</a>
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

          {/* Right image with overlay card */}
          <div className="lg:col-span-5">
            <div className="relative sba-img-hover rounded-2xl shadow-[0_12px_32px_rgba(0,0,0,0.10)]">
              <img
                src="https://images.unsplash.com/photo-1573497620053-ea5300f94f21?auto=format&fit=crop&w=1200&q=80"
                alt="Independent professional working on a laptop in a modern workspace"
                className="rounded-2xl w-full h-[300px] md:h-[360px] object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl border border-sba-cream px-4 py-3.5 shadow-lg">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-sba-gold" />
                  <h3 className="font-heading text-[15px] font-bold text-sba-navy">Your Profile Matters</h3>
                </div>
                <p className="text-[12px] text-sba-charcoal/65 font-body leading-relaxed">
                  Showcase your services, experience, certifications, and availability so SBA can better understand where you fit.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}