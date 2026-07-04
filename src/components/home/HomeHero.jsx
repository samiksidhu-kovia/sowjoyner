import React from "react";
import { Link } from "react-router-dom";

export default function HomeHero() {
  return (
    <section className="bg-white overflow-hidden">
      <div className="sba-container pt-10 pb-10 md:pt-[72px] md:pb-14 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Text */}
          <div>
            <p className="sba-label">Housing • Opportunity • Community</p>
            <h1
              className="font-heading font-bold text-sba-navy mb-5"
              style={{
                fontSize: "clamp(2.25rem, 4.6vw, 3.5rem)",
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
                maxWidth: "20ch",
              }}
            >
              Building Stable Futures Through Housing, Opportunity, and Community.
            </h1>
            <p className="text-base text-sba-charcoal/70 font-body leading-relaxed mb-7 max-w-xl">
              SowJoyner Branch Alliance helps individuals, workers, medical professionals, traveling professionals, sojourners, families, employers, and community partners access housing stability, workforce opportunities, and supportive resources during seasons of transition.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-3 mb-4">
              <Link to="/housing" className="btn-sba-primary">Find Housing</Link>
              <Link to="/employment" className="btn-sba-secondary">Find Employment</Link>
            </div>
            <div className="flex flex-wrap gap-3 mb-6">
              <Link to="/employers" className="btn-sba-outline text-sm px-5 py-2.5">Hire Talent</Link>
              <Link to="/partners" className="btn-sba-outline text-sm px-5 py-2.5">Become a Partner</Link>
            </div>

            {/* Trust row */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
              {["Transitional Housing", "Workforce Placement", "Community Support"].map((t) => (
                <div key={t} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sba-forest" />
                  <span className="text-[13px] font-body text-sba-charcoal/65">{t}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Image + accent card */}
          <div className="relative">
            <div className="sba-img-hover rounded-[1.5rem] overflow-hidden shadow-xl">
              <img
                src="https://media.base44.com/images/public/6a49397f6372b969d8f60077/edcb4ddc6_generated_0fa52ab8.png"
                alt="Diverse community of professionals, families, and workers together"
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Accent card */}
            <div className="absolute -bottom-4 left-3 md:left-5 bg-white rounded-xl shadow-lg border border-sba-cream px-4 py-3 max-w-[210px]">
              <p className="font-heading text-[13px] font-bold text-sba-navy mb-0.5">Housing • Work • Support</p>
              <p className="text-[11px] text-sba-charcoal/55 font-body leading-snug">Guided pathways for people in transition</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}