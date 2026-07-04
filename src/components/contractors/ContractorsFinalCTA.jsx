import React from "react";
import { Link } from "react-router-dom";

export default function ContractorsFinalCTA() {
  return (
    <section className="bg-white px-4 py-14 md:py-20">
      <div className="sba-container">
        <div className="relative bg-sba-cream rounded-2xl border border-sba-cream px-6 md:px-10 py-10 md:py-12 text-center max-w-3xl mx-auto">
          <div className="absolute top-0 left-0 right-0 h-1 bg-sba-gold rounded-t-2xl" />
          <p className="sba-label">Not Ready?</p>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-3 leading-tight">
            Not Ready to Register?
          </h2>
          <p className="text-base text-sba-charcoal/70 font-body leading-relaxed mb-7 max-w-xl mx-auto">
            SBA can help you understand whether the contractor network, employment pathway, or partnership route is the right next step.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="btn-sba-primary">Contact SBA</Link>
            <Link to="/employment" className="btn-sba-outline">Explore Employment</Link>
          </div>
        </div>
      </div>
    </section>
  );
}