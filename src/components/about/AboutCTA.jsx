import React from "react";
import { Link } from "react-router-dom";

export default function AboutCTA() {
  return (
    <section className="bg-white px-4 py-14 md:py-20">
      <div className="sba-container">
        <div className="relative bg-sba-cream rounded-2xl border border-sba-cream px-6 md:px-10 py-10 md:py-12 text-center max-w-3xl mx-auto">
          <div className="absolute top-0 left-0 right-0 h-1 bg-sba-gold rounded-t-2xl" />
          <p className="sba-label">Get Started</p>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-3 leading-tight">
            Ready to Move Forward With SBA?
          </h2>
          <p className="text-base text-sba-charcoal/70 font-body leading-relaxed mb-7 max-w-xl mx-auto">
            Whether you need housing, work, partnership, or support, SBA is designed to help connect people with the right next step.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="btn-sba-primary">Get Started</Link>
            <Link to="/contact" className="btn-sba-outline">Contact SBA</Link>
          </div>
        </div>
      </div>
    </section>
  );
}