import React from "react";
import { Link } from "react-router-dom";

export default function HomeCTA() {
  return (
    <section className="bg-white">
      <div className="sba-container pt-8 md:pt-10 pb-12 md:pb-16 px-4">
        <div className="max-w-4xl mx-auto bg-sba-cream rounded-2xl border border-sba-cream relative overflow-hidden px-8 py-10 md:px-12 md:py-12 text-center">
          {/* Gold top border accent */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-sba-gold/70" />
          <p className="sba-label">Take the Next Step</p>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-3">
            Ready to Take the Next Step?
          </h2>
          <p className="text-[15px] text-sba-charcoal/70 font-body leading-relaxed mb-7 max-w-xl mx-auto">
            Whether you need housing, work, talent, partnership, or support, SBA is designed to help you move forward with dignity and purpose.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/housing" className="btn-sba-primary text-sm">Apply for Housing</Link>
            <Link to="/employment" className="btn-sba-secondary text-sm">Search Opportunities</Link>
            <Link to="/employers" className="btn-sba-outline text-sm">Hire Talent</Link>
            <Link to="/contact" className="btn-sba-outline text-sm">Contact SBA</Link>
          </div>
        </div>
      </div>
    </section>
  );
}